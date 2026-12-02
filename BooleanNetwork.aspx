<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="BooleanNetwork.aspx.cs" Inherits="BooleanNetworkWebApp.BooleanNetworkWebPage" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html xmlns="http://www.w3.org/1999/xhtml" >
<head runat="server">
    <title></title>
</head>
<body>
    <form id="form1" runat="server">
    <div>
        <table>
            <tr>
                <td colspan="2" style="border-style: ridge">
                    <img src="Dynamics.aspx" alt="Boolean Network Dynamics" />
                </td>
            </tr>
            <tr>
                <td>
                    <table style="border-style: groove">
                        <tr>
                            <td>
                                <asp:Label runat="server" Text="Number of nodes (N):" />
                                <asp:TextBox runat="server" ID="NText" Width="50px" />
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <asp:Label runat="server" Text="Number of connections to each node (K):" />
                                <asp:TextBox runat="server" ID="KText" Width="50px" />
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <asp:Label runat="server" Text="Number of iterations:" />
                                <asp:TextBox runat="server" ID="IterationsText" Width="50px" />
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <asp:Button runat="server" ID="GenerateButton" Text="Generate Random Network" 
                                    Width="200px" onclick="GenerateButton_Click" />
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
        <table>
            <tr>
                <td>
                    <asp:Label runat="server" Text="Nodes (select a node to modify it):" />
                    <br />
                    <asp:ListBox runat="server" ID="NodesList" Width="400px" Height="200px" 
                        AutoPostBack="True" 
                        onselectedindexchanged="NodesList_SelectedIndexChanged" />
                </td>
                <td>
                    <table>
                        <tr>
                            <td>
                                <table style="border-style: groove">
                                    <tr>
                                        <td>
                                            <asp:Label runat="server" Text="ID: " />
                                            <asp:TextBox runat="server" ID="IDText" Enabled="false" Width="50px" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <asp:Label runat="server" Text="State: " />
                                            <asp:TextBox runat="server" ID="StateText" Width="50px" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <asp:Label runat="server" Text="Function number: " />
                                            <asp:TextBox runat="server" ID="FuncNumText" Width="50px" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <asp:Label runat="server" Text="Input nodes:" />
                                            <br />
                                            <asp:ListBox runat="server" ID="InputNodesList" Width="50px" Height="100px" 
                                                SelectionMode="Multiple" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <asp:Button runat="server" ID="ModifyButton" Text="Modify Node" 
                                                Width="150px" Enabled="false" onclick="ModifyButton_Click" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <asp:Label runat="server" ID="ErrorLabel" Text="" ForeColor="Red" />
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
            <tr>
                <td>
                    <asp:Button runat="server" ID="GoButton" Text="Run Network" onclick="GoButton_Click" 
                        Width="150px" Enabled="False" />
                </td>
            </tr>
        </table>
    </div>
    </form>
</body>
</html>
